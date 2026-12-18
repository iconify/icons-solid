import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ot3_9wrpj.css';
import '../../css/j/je5izgxar.css';
import '../../css/e/eb8ft5b-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ot3_9wrpj"/><path class="je5izgxar"/><path class="eb8ft5b-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-start-horizontal"} {...others} />);
}

export default Component;
