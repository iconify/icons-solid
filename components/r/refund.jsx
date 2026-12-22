import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ylrrokkek.css';
import '../../css/t/t382i1b8h.css';
import '../../css/m/mc2zb0bvp.css';
import '../../css/z/zd8ln7b9e.css';
import '../../css/i/idx9cjouf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="ylrrokkek"/><circle class="t382i1b8h"/><g class="mc2zb0bvp"><path class="zd8ln7b9e"/><path class="idx9cjouf"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:refund"} {...others} />);
}

export default Component;
