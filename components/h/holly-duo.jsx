import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y_9_7ab7b.css';
import '../../css/j/japiokbbn.css';
import '../../css/l/lumor0her.css';
import '../../css/t/t5b2k167m.css';
import '../../css/g/gz1q7l7ys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y_9_7ab7b"/><path class="japiokbbn"/><circle class="lumor0her wm-a"/><circle class="t5b2k167m wm-a"/><circle class="gz1q7l7ys wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:holly-duo"} {...others} />);
}

export default Component;
