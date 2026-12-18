import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amjgkacda.css';
import '../../css/f/fqolf2ber.css';
import '../../css/k/k1uo7ob9t.css';
import '../../css/s/svmrnc-5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="amjgkacda"/><path class="fqolf2ber"/><path class="k1uo7ob9t"/><path class="svmrnc-5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square"} {...others} />);
}

export default Component;
