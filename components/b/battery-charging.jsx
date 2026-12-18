import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/iq-9c81al.css';
import '../../css/e/ezsn7db9b.css';
import '../../css/f/fumpeub8b.css';
import '../../css/i/i1psi_bob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGdUEegcQE" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="iq-9c81al"/></mask></defs><g mask="url(#SVGdUEegcQE)"><path class="ezsn7db9b"/></g><g mask="url(#SVGdUEegcQE)"><path class="fumpeub8b"/></g><path class="i1psi_bob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:battery-charging"} {...others} />);
}

export default Component;
