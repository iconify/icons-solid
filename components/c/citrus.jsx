import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/sytsu8bfd.css';
import '../../css/w/wyl34ccpt.css';
import '../../css/j/jnfxlybzv.css';
import '../../css/g/g89ukipti.css';
import '../../css/z/zhdunf4ma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="sytsu8bfd"/><path class="wyl34ccpt"/><path class="jnfxlybzv"/><path class="g89ukipti"/><path class="zhdunf4ma"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:citrus"} {...others} />);
}

export default Component;
