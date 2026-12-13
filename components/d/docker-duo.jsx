import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a0z7gglbg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2slopd2e.css';
import '../../css/y/yngx9jb9g.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a0z7gglbg secondary"/><g class="dt0cm9dhy primary"><path class="j2slopd2e"/><path class="yngx9jb9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:docker-duo"} {...others} />);
}

export default Component;
