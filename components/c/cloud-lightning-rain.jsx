import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/uaqagbtnp.css';
import '../../css/b/bkcru5bge.css';
import '../../css/u/um9glumsc.css';
import '../../css/z/z-up93h1e.css';
import '../../css/c/c4vg0_6-j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGKDqFse4l" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="uaqagbtnp"/></mask></defs><g mask="url(#SVGKDqFse4l)"><path class="bkcru5bge"/></g><path class="um9glumsc"/><path class="z-up93h1e"/><path class="c4vg0_6-j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-lightning-rain"} {...others} />);
}

export default Component;
