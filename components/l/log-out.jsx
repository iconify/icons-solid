import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oycuaeiro.css';
import '../../css/r/rg47jvbpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oycuaeiro"/><path class="rg47jvbpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:log-out"} {...others} />);
}

export default Component;
