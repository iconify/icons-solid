import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ts-_ekb8a.css';
import '../../css/l/ls0a2dknb.css';
import '../../css/i/ily3yyakt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ts-_ekb8a"/><path class="ls0a2dknb"/><path class="ily3yyakt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:remote"} {...others} />);
}

export default Component;
