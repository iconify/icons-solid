import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gjefs2hqb.css';
import '../../css/z/znpgwybfl.css';
import '../../css/i/if8ng99nn.css';
import '../../css/z/zs-2lkbcj.css';
import '../../css/d/d3e-ehh8h.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="gjefs2hqb"/><path class="znpgwybfl"/><path class="if8ng99nn"/><path class="zs-2lkbcj"/><path class="d3e-ehh8h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:crio"} {...others} />);
}

export default Component;
