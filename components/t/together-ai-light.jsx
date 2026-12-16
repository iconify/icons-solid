import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xi6c7_cyq.css';
import '../../css/v/vo7lxzbjn.css';
import '../../css/n/nxmpddcvs.css';

const viewBox = {"width":484.98,"height":452.5};
const content = `<path class="xi6c7_cyq"/><path class="vo7lxzbjn"/><path class="nxmpddcvs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:together-ai-light"} {...others} />);
}

export default Component;
