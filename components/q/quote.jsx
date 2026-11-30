import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wsgfrkhmj.css';
import '../../css/w/wnz73ybrq.css';
import '../../css/t/t28xtbb9h.css';
import '../../css/o/oi6fkbb2s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wsgfrkhmj"/><path class="wnz73ybrq"/><path class="t28xtbb9h"/><path class="oi6fkbb2s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:quote"} {...others} />);
}

export default Component;
