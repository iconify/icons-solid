import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tvqx97mdl.css';
import '../../css/r/rq4izbc9z.css';
import '../../css/g/gtobtcbrj.css';
import '../../css/j/jpdq7ob0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tvqx97mdl"/><path class="rq4izbc9z"/><path class="gtobtcbrj"/><path class="jpdq7ob0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:orbit"} {...others} />);
}

export default Component;
