import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzh2cgvok.css';
import '../../css/b/bjnuavsku.css';
import '../../css/g/gwa_t_bbw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzh2cgvok"/><path class="bjnuavsku"/><line x1="15" x2="20.75" y1="16.5" y2="16.5"/><circle class="gwa_t_bbw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:football-helmet"} {...others} />);
}

export default Component;
