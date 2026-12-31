import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/raa67kbpy.css';
import '../../css/o/o8t-r2gha.css';
import '../../css/l/lgpc70bvo.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="raa67kbpy"/><path class="o8t-r2gha"/><path class="lgpc70bvo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:paraview"} {...others} />);
}

export default Component;
