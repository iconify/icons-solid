import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/grvcv-k1g.css';
import '../../css/a/amggx2ury.css';
import '../../css/j/jbhbu5bfa.css';
import '../../css/v/v6z-7cf5e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="grvcv-k1g"/><path class="amggx2ury"/><path class="jbhbu5bfa"/><path class="v6z-7cf5e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:carrot"} {...others} />);
}

export default Component;
