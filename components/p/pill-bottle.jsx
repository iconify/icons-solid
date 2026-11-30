import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mbqz1jbek.css';
import '../../css/m/mqlkbqb4l.css';
import '../../css/f/fvhicfb-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mbqz1jbek"/><path class="mqlkbqb4l"/><path class="fvhicfb-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pill-bottle"} {...others} />);
}

export default Component;
