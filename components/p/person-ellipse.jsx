import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y-jnxebfo.css';
import '../../css/j/jvca4k40x.css';
import '../../css/r/r28egxbtw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y-jnxebfo"/><path class="jvca4k40x"/><circle class="r28egxbtw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-ellipse"} {...others} />);
}

export default Component;
