import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/u/uwrt4ugaw.css';
import '../../css/p/pqb0e6s5b.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="y9tr6bcfx"><path class="uwrt4ugaw"/><path class="pqb0e6s5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hanger"} {...others} />);
}

export default Component;
