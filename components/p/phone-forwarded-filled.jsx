import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/azf3nmb6f.css';
import '../../css/m/mja955j-z.css';
import '../../css/y/ymhuvfz3p.css';
import '../../css/n/nok4zacfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="azf3nmb6f"/><path class="mja955j-z"/><path class="ymhuvfz3p"/><path class="nok4zacfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-forwarded-filled"} {...others} />);
}

export default Component;
