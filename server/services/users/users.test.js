const { assertAdmin, assertEmailVerified, requiresVerifiedEmail } = require('./index');

const sdkFor = emailVerified => ({
  currentUser: {
    show: jest.fn().mockResolvedValue({ data: { data: { attributes: { emailVerified } } } }),
  },
});

describe('email verification', () => {
  it('is needed for payments and offers', () => {
    expect(requiresVerifiedEmail('transition/request-payment')).toBe(true);
    expect(requiresVerifiedEmail('transition/customer-make-offer')).toBe(true);
    expect(requiresVerifiedEmail('transition/request-payment-after-offer')).toBe(true);
    expect(requiresVerifiedEmail('transition/inquire')).toBe(false);
  });

  it('throws for an unverified user', async () => {
    await expect(assertEmailVerified(sdkFor(false))).rejects.toMatchObject({
      status: 403,
      statusText: 'email-not-verified',
    });
    await expect(assertEmailVerified(sdkFor(true))).resolves.toBeUndefined();
  });
});

describe('admin check', () => {
  const sdkForAdmin = isAdmin => ({
    currentUser: {
      show: jest.fn().mockResolvedValue({
        data: {
          data: {
            id: { uuid: 'user-1' },
            attributes: { profile: { metadata: isAdmin === undefined ? {} : { isAdmin } } },
          },
        },
      }),
    },
  });

  it('accepts isAdmin as true or as the text "true"', async () => {
    await expect(assertAdmin(sdkForAdmin(true))).resolves.toBe('user-1');
    await expect(assertAdmin(sdkForAdmin('true'))).resolves.toBe('user-1');
  });

  it('refuses everyone else', async () => {
    for (const value of [undefined, false, 'false', 1, 'yes']) {
      // eslint-disable-next-line no-await-in-loop
      await expect(assertAdmin(sdkForAdmin(value))).rejects.toMatchObject({
        status: 403,
        statusText: 'not-admin',
      });
    }
  });
});
