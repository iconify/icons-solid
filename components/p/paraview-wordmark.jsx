import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hrehj9b1z.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="hrehj9b1z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:paraview-wordmark"} {...others} />);
}

export default Component;
