import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bec2habfs.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ocxr2abfp.css';
import '../../css/g/gj14tq4vp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="bec2habfs secondary"/><g class="dt0cm9dhy primary"><path class="ocxr2abfp"/><path class="gj14tq4vp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:nodejs-duo"} {...others} />);
}

export default Component;
