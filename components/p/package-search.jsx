import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/k/k6whurbov.css';
import '../../css/u/uhlnfhbwy.css';
import '../../css/x/x-8rqbhdu.css';
import '../../css/c/ce30dnbbu.css';
import '../../css/e/el78ow16l.css';
import '../../css/h/h2chzxbdw.css';
import '../../css/x/xbwkl2bjd.css';
import '../../css/c/c9uk522cr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="k6whurbov wm-shadow"/><path class="uhlnfhbwy wm-s"/><path class="wm-shadow x-8rqbhdu"/><path class="ce30dnbbu"/><path class="el78ow16l"/><path class="h2chzxbdw wm-s"/><path class="wm-s xbwkl2bjd"/><path class="c9uk522cr wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:package-search"} {...others} />);
}

export default Component;
