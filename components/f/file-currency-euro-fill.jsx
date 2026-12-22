import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.k137ktr5i {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Zm-3.697 7H9a1 1 0 0 0 0 2h.303a3.832 3.832 0 0 0 6.404 1.707a.999.999 0 1 0-1.414-1.414A1.828 1.828 0 0 1 11.468 16H12a1 1 0 0 0 0-2h-.532a1.832 1.832 0 0 1 2.825-.293a.999.999 0 1 0 1.414-1.414A3.82 3.82 0 0 0 13 11.172A3.83 3.83 0 0 0 9.303 14");
}
</style><path class="k137ktr5i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:file-currency-euro-fill"} {...others} />);
}

export default Component;
