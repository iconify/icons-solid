import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s63-9j8-e.css';
import '../../css/a/ak4wbei9h.css';
import '../../css/f/ftpb55bxl.css';
import '../../css/o/oolcwj7vz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s63-9j8-e"/><path class="ak4wbei9h"/><path class="ftpb55bxl"/><path class="oolcwj7vz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:antenna"} {...others} />);
}

export default Component;
