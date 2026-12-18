import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/p/pyl_1eb6c.css';
import '../../css/f/fj4nag4ch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="pyl_1eb6c"/><path class="fj4nag4ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:locker"} {...others} />);
}

export default Component;
