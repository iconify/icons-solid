import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/ht_dw17_l.css';

const viewBox = {"width":615.286,"height":149.225};
const content = `<path class="ht_dw17_l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:metro-goldwyn-mayer"} {...others} />);
}

export default Component;
