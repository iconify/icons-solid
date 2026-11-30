import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wu1kwxb6y.css';
import '../../css/h/h-f8vdb8k.css';
import '../../css/e/eb8q9wbgb.css';
import '../../css/v/vmyh4gfku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wu1kwxb6y"/><path class="h-f8vdb8k"/><path class="eb8q9wbgb"/><path class="vmyh4gfku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hard-hat"} {...others} />);
}

export default Component;
