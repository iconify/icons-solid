import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rizhbdw2i.css';
import '../../css/g/g7ejak3uq.css';
import '../../css/j/jv80dm3cb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rizhbdw2i"/><path class="g7ejak3uq"/><path class="jv80dm3cb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stamp"} {...others} />);
}

export default Component;
