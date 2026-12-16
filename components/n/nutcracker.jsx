import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/odugac55m.css';
import '../../css/z/znkuk125a.css';
import '../../css/w/wo6ozbb-l.css';
import '../../css/c/ci-74n2wv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="odugac55m"/><circle class="znkuk125a"/><circle class="wo6ozbb-l"/><path class="ci-74n2wv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:nutcracker"} {...others} />);
}

export default Component;
