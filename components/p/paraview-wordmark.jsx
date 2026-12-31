import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d5kwracmm.css';
import '../../css/a/a37dvjbxl.css';
import '../../css/l/l25vl-b9b.css';
import '../../css/t/tk7nb3bhw.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="d5kwracmm"/><path class="a37dvjbxl"/><path class="l25vl-b9b"/><path class="tk7nb3bhw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:paraview-wordmark"} {...others} />);
}

export default Component;
