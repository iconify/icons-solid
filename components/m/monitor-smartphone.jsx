import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/n/n42-xvhkm.css';
import '../../css/g/gk8owi3iz.css';
import '../../css/g/gtt105bsm.css';
import '../../css/b/bbkrflbjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGrUwu2b4J" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="n42-xvhkm"/></mask></defs><g mask="url(#SVGrUwu2b4J)"><path class="gk8owi3iz"/></g><g mask="url(#SVGrUwu2b4J)"><path class="gtt105bsm"/></g><path class="bbkrflbjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:monitor-smartphone"} {...others} />);
}

export default Component;
