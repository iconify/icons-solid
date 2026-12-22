import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/di6rydb5c.css';
import '../../css/m/mo7t5n3sk.css';
import '../../css/u/ucvmwobkg.css';
import '../../css/e/eotmn9b9v.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="di6rydb5c"/><path class="mo7t5n3sk"/><path class="ucvmwobkg"/><path class="eotmn9b9v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:knative"} {...others} />);
}

export default Component;
