import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pm50_ibkr.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cd2m1pbqi.css';
import '../../css/s/s1soicays.css';
import '../../css/g/gsm4sis9y.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pm50_ibkr secondary"/><g class="dt0cm9dhy primary"><path class="cd2m1pbqi"/><path class="s1soicays"/><path class="gsm4sis9y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:combination-lock-duo"} {...others} />);
}

export default Component;
