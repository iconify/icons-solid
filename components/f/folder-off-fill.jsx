import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qwhb5ibkw {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L18.586 21H5a3 3 0 0 1-3-3V6c0-.448.099-.889.292-1.293l-.999-1a.999.999 0 1 1 1.414-1.414M21.923 18.68L6.243 3H10c.265 0 .52.105.707.293L12.414 5H19a3 3 0 0 1 3 3v10q0 .345-.077.68");
}
</style><path class="qwhb5ibkw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:folder-off-fill"} {...others} />);
}

export default Component;
