import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/f/fxkf5gb0u.css';
import '../../css/y/yfsby8b8q.css';
import '../../css/m/mgzaiiz8n.css';
import '../../css/d/dm7y8zbrv.css';
import '../../css/j/ju7npbcup.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="fxkf5gb0u"/><path class="yfsby8b8q"/><path class="mgzaiiz8n"/><path class="dm7y8zbrv"/><path class="ju7npbcup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:file-terminal"} {...others} />);
}

export default Component;
