import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p9ipp4w9u.css';
import '../../css/q/qg45rzbhh.css';
import '../../css/z/zcqyc_w_m.css';

const viewBox = {"width":1024,"height":1024};
const content = `<rect class="p9ipp4w9u"/><path class="qg45rzbhh"/><path class="zcqyc_w_m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:jaldilo"} {...others} />);
}

export default Component;
