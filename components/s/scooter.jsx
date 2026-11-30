import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r77uihbbb.css';
import '../../css/j/jfzfspbwx.css';
import '../../css/k/k10pg4_re.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r77uihbbb"/><path class="jfzfspbwx"/><path class="k10pg4_re"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scooter"} {...others} />);
}

export default Component;
