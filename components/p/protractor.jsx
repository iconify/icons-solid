import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xi3oxvi9p.css';
import '../../css/t/taqlnesjz.css';
import '../../css/h/hg10_ibqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xi3oxvi9p"/><path class="taqlnesjz"/><path class="hg10_ibqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:protractor"} {...others} />);
}

export default Component;
