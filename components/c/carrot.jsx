import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zsn6xpb1g.css';
import '../../css/w/wp_1a8teu.css';
import '../../css/d/d_obttb7r.css';
import '../../css/l/lbnheub3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zsn6xpb1g"/><path class="wp_1a8teu"/><path class="d_obttb7r"/><path class="lbnheub3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:carrot"} {...others} />);
}

export default Component;
