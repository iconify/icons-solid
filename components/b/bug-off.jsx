import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/q/qovquachp.css';
import '../../css/f/fl_rwlbyq.css';
import '../../css/e/ex9coubcm.css';
import '../../css/w/wx2um3bga.css';
import '../../css/q/qcnjmgb7w.css';
import '../../css/q/qem-ynb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGXyQ7ccma" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="qovquachp"/></mask></defs><g mask="url(#SVGXyQ7ccma)"><path class="fl_rwlbyq"/></g><g mask="url(#SVGXyQ7ccma)"><path class="ex9coubcm"/></g><g mask="url(#SVGXyQ7ccma)"><path class="wx2um3bga"/></g><g mask="url(#SVGXyQ7ccma)"><path class="qcnjmgb7w"/></g><path class="qem-ynb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bug-off"} {...others} />);
}

export default Component;
