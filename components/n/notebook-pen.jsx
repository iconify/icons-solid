import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/n/nf9qhdbmz.css';
import '../../css/q/qk252cbkp.css';
import '../../css/k/kom5sw0rz.css';
import '../../css/v/vdh8tyzxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGBItHmiro" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="nf9qhdbmz"/></mask></defs><g mask="url(#SVGBItHmiro)"><path class="qk252cbkp"/></g><g mask="url(#SVGBItHmiro)"><path class="kom5sw0rz"/></g><path class="vdh8tyzxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook-pen"} {...others} />);
}

export default Component;
