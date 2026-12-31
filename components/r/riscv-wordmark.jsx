import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cqstv9b5d.css';
import '../../css/o/on87yvvoq.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="cqstv9b5d"/><path class="on87yvvoq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:riscv-wordmark"} {...others} />);
}

export default Component;
