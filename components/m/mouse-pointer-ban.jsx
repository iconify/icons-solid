import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o18-y6wax.css';
import '../../css/j/jjrtgwb3z.css';
import '../../css/p/p5jr2jo9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o18-y6wax"/><path class="jjrtgwb3z"/><path class="p5jr2jo9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mouse-pointer-ban"} {...others} />);
}

export default Component;
