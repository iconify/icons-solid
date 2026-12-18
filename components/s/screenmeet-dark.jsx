import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tjzqsdgnt.css';
import '../../css/q/qhh0m9swj.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="tjzqsdgnt"/><path class="qhh0m9swj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:screenmeet-dark"} {...others} />);
}

export default Component;
