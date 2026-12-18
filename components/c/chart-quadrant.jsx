import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qz9r102-n.css';
import '../../css/n/nwdc9zbyn.css';
import '../../css/h/hbyfiubwr.css';
import '../../css/f/fn7yylbgo.css';
import '../../css/e/e3mzjlb-f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qz9r102-n"/><path class="nwdc9zbyn"/><path class="hbyfiubwr"/><path class="fn7yylbgo"/><path class="e3mzjlb-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-quadrant"} {...others} />);
}

export default Component;
