import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ao_6a9jhm.css';
import '../../css/q/qsgvu3bql.css';

const viewBox = {"width":16,"height":16};
const content = `<path clip-rule="evenodd" class="ao_6a9jhm"/><path class="qsgvu3bql"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:light-bulb-16"} {...others} />);
}

export default Component;
