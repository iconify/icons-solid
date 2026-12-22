import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n2zxtn0ru.css';
import '../../css/t/tjo9hcnyo.css';
import '../../css/a/a7rncr5ev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><circle class="n2zxtn0ru"/><circle class="tjo9hcnyo"/><path class="a7rncr5ev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:percent"} {...others} />);
}

export default Component;
