import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/uaqagbtnp.css';
import '../../css/d/d6i51nbxa.css';
import '../../css/u/um9glumsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGKDqFse4l" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="uaqagbtnp"/></mask></defs><g mask="url(#SVGKDqFse4l)"><path class="d6i51nbxa"/></g><path class="um9glumsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-lightning"} {...others} />);
}

export default Component;
