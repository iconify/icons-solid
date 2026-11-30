import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nl329xbnb.css';
import '../../css/w/wpm7etbjt.css';
import '../../css/y/y2tq6lxdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nl329xbnb"/><path class="wpm7etbjt"/><path class="y2tq6lxdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:briefcase"} {...others} />);
}

export default Component;
