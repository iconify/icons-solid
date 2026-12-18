import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a0wpzdbcb.css';
import '../../css/j/jc0gxsbmk.css';
import '../../css/g/gzve81b6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="a0wpzdbcb"/><path class="jc0gxsbmk"/><path class="gzve81b6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-upscale"} {...others} />);
}

export default Component;
