import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/ke5ywgbnb.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/q/qmwh-zb3d.css';
import '../../css/g/gqiagnbqt.css';
import '../../css/t/t9hrtublq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGXECTq4bl" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ke5ywgbnb"/></mask></defs><g mask="url(#SVGXECTq4bl)"><path class="eozz8yb6f"/></g><g mask="url(#SVGXECTq4bl)"><path class="qmwh-zb3d"/></g><path class="gqiagnbqt"/><path class="t9hrtublq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-clock"} {...others} />);
}

export default Component;
