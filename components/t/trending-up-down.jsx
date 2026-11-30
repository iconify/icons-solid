import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yfblx6axs.css';
import '../../css/t/twptqp47y.css';
import '../../css/w/w06qnlbjs.css';
import '../../css/j/jzk3ex2hz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yfblx6axs"/><path class="twptqp47y"/><path class="w06qnlbjs"/><path class="jzk3ex2hz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trending-up-down"} {...others} />);
}

export default Component;
