import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lpxoeuygj.css';
import '../../css/z/zz5erbclp.css';
import '../../css/i/ii-jn2boi.css';
import '../../css/y/ykns58esp.css';
import '../../css/h/hopl7rkvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lpxoeuygj"/><path class="zz5erbclp"/><path class="ii-jn2boi"/><path class="ykns58esp"/><path class="hopl7rkvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ladder"} {...others} />);
}

export default Component;
