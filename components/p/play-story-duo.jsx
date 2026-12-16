import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/joxc28x4e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mh7uisbqy.css';
import '../../css/a/aazgmfb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="joxc28x4e secondary"/><g class="dt0cm9dhy primary"><path class="mh7uisbqy"/><path class="aazgmfb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:play-story-duo"} {...others} />);
}

export default Component;
