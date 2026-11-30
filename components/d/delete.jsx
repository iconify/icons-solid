import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a5oxm8bec.css';
import '../../css/u/usc0f8q6z.css';
import '../../css/c/c_8qdub3o.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="a5oxm8bec"/><path class="usc0f8q6z"/><path class="c_8qdub3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:delete"} {...others} />);
}

export default Component;
