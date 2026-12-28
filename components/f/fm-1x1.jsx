import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wd0yy1rcj.css';
import '../../css/k/k6qxb4j1t.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wd0yy1rcj"/><path class="k6qxb4j1t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:fm-1x1"} {...others} />);
}

export default Component;
