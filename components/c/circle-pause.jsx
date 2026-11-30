import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/p/pf6geuozi.css';
import '../../css/r/rcuvcnb_t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path transform="matrix(.5 0 0 .5 6 6)" class="pf6geuozi"/><path transform="matrix(.5 0 0 .5 6 6)" class="rcuvcnb_t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-pause"} {...others} />);
}

export default Component;
